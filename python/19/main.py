import tempfile
from pathlib import Path

from backup import back_up
from stores import LocalFolder, MemoryStore, ZipArchive

with tempfile.TemporaryDirectory() as tmp:
    documents = LocalFolder(Path(tmp) / "documents")
    documents.write("notes.txt", b"buy milk\n")
    documents.write("photos/cat.jpg", b"\xff\xd8 not really a jpeg")

    memory = MemoryStore()
    print("to memory:", back_up(documents, memory), "bytes,", memory.list_files())

    archive = ZipArchive(Path(tmp) / "backup.zip")
    try:
        print("to zip:", back_up(documents, archive), "bytes")
    except TypeError as e:
        print("to zip: error:", e)
    finally:
        archive.close()
