from abc import ABC, abstractmethod


class MediaItem(ABC):
    """Anything in the user's library."""

    @abstractmethod
    def title(self) -> str: ...

    @abstractmethod
    def duration_minutes(self) -> int | None: ...

    @abstractmethod
    def resume_position_minutes(self) -> int | None: ...

    @abstractmethod
    def page_count(self) -> int | None: ...

    @abstractmethod
    def current_page(self) -> int | None: ...

    @abstractmethod
    def subtitle_languages(self) -> list[str]: ...

    @abstractmethod
    def chapters(self) -> list[str]: ...


class Film(MediaItem):
    def __init__(self, title: str, minutes: int, watched: int, subtitles: list[str]):
        self._title, self._minutes, self._watched, self._subtitles = title, minutes, watched, subtitles

    def title(self) -> str:
        return self._title

    def duration_minutes(self) -> int | None:
        return self._minutes

    def resume_position_minutes(self) -> int | None:
        return self._watched

    def page_count(self) -> int | None:
        return None

    def current_page(self) -> int | None:
        return None

    def subtitle_languages(self) -> list[str]:
        return self._subtitles

    def chapters(self) -> list[str]:
        return []


class Podcast(MediaItem):
    def __init__(self, title: str, minutes: int, listened: int, chapters: list[str]):
        self._title, self._minutes, self._listened, self._chapters = title, minutes, listened, chapters

    def title(self) -> str:
        return self._title

    def duration_minutes(self) -> int | None:
        return self._minutes

    def resume_position_minutes(self) -> int | None:
        return self._listened

    def page_count(self) -> int | None:
        return None

    def current_page(self) -> int | None:
        return None

    def subtitle_languages(self) -> list[str]:
        return []

    def chapters(self) -> list[str]:
        return self._chapters


class Ebook(MediaItem):
    def __init__(self, title: str, pages: int, read_to: int, chapters: list[str]):
        self._title, self._pages, self._read_to, self._chapters = title, pages, read_to, chapters

    def title(self) -> str:
        return self._title

    def duration_minutes(self) -> int | None:
        return None

    def resume_position_minutes(self) -> int | None:
        return None

    def page_count(self) -> int | None:
        return self._pages

    def current_page(self) -> int | None:
        return self._read_to

    def subtitle_languages(self) -> list[str]:
        return []

    def chapters(self) -> list[str]:
        return self._chapters
