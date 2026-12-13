from catalogue import MediaItem


def continue_watching(items: list[MediaItem]) -> list[str]:
    lines = []
    for item in items:
        duration, position = item.duration_minutes(), item.resume_position_minutes()
        if duration and position and position < duration:
            lines.append(f"{item.title()} ({duration - position} min left)")
    return lines


def continue_reading(items: list[MediaItem]) -> list[str]:
    lines = []
    for item in items:
        pages, page = item.page_count(), item.current_page()
        if pages and page and page < pages:
            lines.append(f"{item.title()} (page {page} of {pages})")
    return lines
