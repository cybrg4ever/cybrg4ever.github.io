# File integrity monitoring with SHA-256

## Overview

File metadata alone cannot reliably indicate whether content has changed. This project compares file contents against a trusted baseline using SHA-256 digests.

## Design

The Python command-line tool records filenames and hashes for regular files directly inside a selected folder. A subsequent comparison reports added, modified and deleted files. The browser demo compares two file selections locally.

## Reproducing the demonstration

Run the project demonstration with Python in a local copy of the repository.

```sh
python demo.py
python evaluate.py
python -m unittest -v
```

The repository includes nine comparison scenarios and six CLI tests. Refer to the recorded evaluation for results.

## Limitations

A baseline must remain trustworthy. Hash comparison does not identify who changed a file, and a change reversed between scans may not be detected. The CLI does not recursively monitor nested folders.

## Source

[File Integrity Checker repository](https://github.com/cybrg4ever/A-File-Integrity-Checker-for-Local-Folders)
