from catalogue import Ebook, Film, Podcast
from shelves import continue_reading, continue_watching

library = [
    Film("Arrival", 116, 47, ["en", "fr"]),
    Podcast("Go Time #312", 64, 20, ["Intro", "Generics", "Outro"]),
    Ebook("The Pragmatic Programmer", 352, 120, ["A Pragmatic Philosophy", "A Pragmatic Approach"]),
    Film("Paddington 2", 103, 103, ["en"]),
]

print("Continue watching:", "; ".join(continue_watching(library)))
print("Continue reading:", "; ".join(continue_reading(library)))
