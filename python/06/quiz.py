from dataclasses import dataclass


@dataclass
class Question:
    prompt: str
    options: list[str]
    answer: str


class Quiz:
    PASS_MARK = 0.6

    def __init__(self, title: str, questions: list[Question]):
        self.title = title
        self.questions = questions

    def run(self) -> None:
        print(f"== {self.title} ==")
        score = 0
        for number, q in enumerate(self.questions, 1):
            print(f"Q{number}. {q.prompt}")
            for letter, option in zip("ABCD", q.options):
                print(f"   {letter}) {option}")
            letters = "ABCD"[: len(q.options)]
            answer = input("Your answer: ").strip().upper()
            while len(answer) != 1 or answer not in letters:
                answer = input(f"Please answer {letters[0]}-{letters[-1]}: ").strip().upper()
            if answer == q.answer:
                score += 1
                print("Correct!")
            else:
                print(f"Not quite, it was {q.answer}.")
        result = "pass" if score / len(self.questions) >= self.PASS_MARK else "fail"
        print(f"You scored {score}/{len(self.questions)}: {result}")
