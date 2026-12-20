#!/usr/bin/env python3
"""Checks that the content files and the Decap CMS entries in public/cms/config.yml agree.

Run by hand: python scripts/check-cms.py   (needs PyYAML; it is not part of the build)

For every file entry in the config it walks the content JSON against the entry's field tree
and reports, in both directions:
- a key in the JSON that the CMS does not declare (the editor would not show it);
- a declared field that is required (Decap's default) but missing from the JSON;
- a type mismatch: a text widget holding a list or object, a list with fields holding strings,
  a list of strings holding objects, an object widget holding a string, and so on.

Exit code 1 when anything is reported. Errors and warnings are printed with the file and path.
"""
import io
import json
import os
import sys

import yaml

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CONFIG = os.path.join(ROOT, "public", "cms", "config.yml")

SCALAR_WIDGETS = {"string", "text", "markdown", "image", "select", "number", "boolean", "datetime", "code", "file", "relation"}


def kind_of(value):
    if isinstance(value, dict):
        return "object"
    if isinstance(value, list):
        return "list"
    if value is None:
        return "null"
    return "scalar"


def check_field(field, value, path, problems):
    """Checks one value against one field definition from the config."""
    name = field.get("name", "?")
    widget = field.get("widget", "string")
    required = field.get("required", True)

    if value is None or (isinstance(value, str) and value == "" and not required):
        return
    if widget == "object":
        if kind_of(value) != "object":
            problems.append(f"{path}: CMS expects an object, JSON has {kind_of(value)}")
            return
        check_object(field.get("fields", []), value, path, problems)
    elif widget == "list":
        if kind_of(value) != "list":
            problems.append(f"{path}: CMS expects a list, JSON has {kind_of(value)}")
            return
        if "fields" in field:
            for i, item in enumerate(value):
                if kind_of(item) != "object":
                    problems.append(f"{path}[{i}]: CMS expects an object per item, JSON has {kind_of(item)}")
                    continue
                check_object(field["fields"], item, f"{path}[{i}]", problems)
        elif "field" in field:
            for i, item in enumerate(value):
                check_field(dict(field["field"], name=f"{name}[]"), item, f"{path}[{i}]", problems)
        else:
            for i, item in enumerate(value):
                if kind_of(item) != "scalar":
                    problems.append(f"{path}[{i}]: CMS expects a plain text item, JSON has {kind_of(item)}")
    elif widget in SCALAR_WIDGETS:
        if kind_of(value) != "scalar":
            problems.append(f"{path}: CMS expects text ({widget}), JSON has {kind_of(value)}")
    else:
        problems.append(f"{path}: unknown widget '{widget}' in config")


def check_object(fields, value, path, problems):
    """Checks a dict against a list of field definitions, in both directions."""
    declared = {f["name"]: f for f in fields}
    for key in value:
        if key not in declared:
            where = f"{path}.{key}" if path else key
            problems.append(f"{where}: in the JSON but not declared in the CMS")
    for f in fields:
        sub = f"{path}.{f['name']}" if path else f["name"]
        if f["name"] not in value:
            if f.get("required", True):
                problems.append(f"{sub}: declared in the CMS and required, but missing from the JSON")
            elif f.get("widget") == "object":
                # The editor fills in an empty object for a missing optional object, and then
                # its required inner fields block saving. Found in the editor test on 2026-12-14.
                for inner in f.get("fields", []):
                    if inner.get("required", True) and inner.get("widget", "string") in SCALAR_WIDGETS:
                        problems.append(
                            f"{sub}: optional, but missing from the JSON, and its required field "
                            f"'{inner['name']}' would block saving in the editor; mark it required: false"
                        )
            continue
        check_field(f, value[f["name"]], sub, problems)


def check_collections(config, content_root):
    report = {}
    for collection in config.get("collections", []):
        files = collection.get("files") or [collection]
        for entry in files:
            rel = entry.get("file")
            if not rel:
                continue
            full = os.path.join(ROOT, rel)
            problems = []
            if not os.path.exists(full):
                problems.append("file does not exist")
            else:
                with io.open(full, encoding="utf-8") as fh:
                    data = json.load(fh)
                check_object(entry.get("fields", []), data, "", problems)
            report[rel] = problems
    return report


def main():
    with io.open(CONFIG, encoding="utf-8") as fh:
        config = yaml.safe_load(fh)
    report = check_collections(config, ROOT)
    total = 0
    for rel, problems in report.items():
        if problems:
            print(f"{rel}")
            for p in problems:
                print(f"   {p}")
            total += len(problems)
    print(f"CMS check: {total} problem(s) in {sum(1 for p in report.values() if p)} of {len(report)} file(s).")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
