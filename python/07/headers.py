class Headers(dict):
    """HTTP headers. Header names are case-insensitive, as HTTP requires."""

    def __setitem__(self, name: str, value: str) -> None:
        super().__setitem__(name.lower(), value)

    def __getitem__(self, name: str) -> str:
        return super().__getitem__(name.lower())
