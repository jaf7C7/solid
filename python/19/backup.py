from stores import FileStore


def back_up(source: FileStore, destination: FileStore) -> int:
    """Copies every file from source to destination and returns the number of
    bytes copied."""
    for store in (source, destination):
        if not isinstance(store, FileStore):
            raise TypeError(f"{type(store).__name__} is not a FileStore")
    copied = 0
    for name in source.list_files():
        data = source.read(name)
        destination.write(name, data)
        copied += len(data)
    return copied
