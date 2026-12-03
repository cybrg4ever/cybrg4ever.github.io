# Versioned backups and recovery

## Overview

Reliable recovery requires more than copying files. A backup must be identifiable, verifiable and restorable without overwriting existing data.

## Design

The Python application creates dated ZIP backups of local folders, verifies backed-up contents using SHA-256 and restores a selected version into a new destination. It runs offline using the standard library.

## Demonstration

The repository provides a demonstration using temporary practice files.

```sh
python demo.py
```

The project also includes recorded demonstration output. The browser edition provides a session-only simulation of snapshots and recovery.

## Limitations

Versioning and digest verification do not replace off-site backup storage, access controls or a trusted backup manifest. Recovery procedures should be tested before relying on them.

## Source

[Versioned Backup & Recovery repository](https://github.com/cybrg4ever/versioned-backup-recovery)
