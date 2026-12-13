import io
import sys

from quiz import Question, Quiz

quiz = Quiz(
    "General knowledge",
    [
        Question("What is the capital of Australia?", ["Sydney", "Melbourne", "Canberra", "Perth"], "C"),
        Question("Which planet is closest to the Sun?", ["Venus", "Earth", "Mercury"], "C"),
        Question("How many sides does a hexagon have?", ["5", "6", "8"], "B"),
    ],
)

# Quiz.run reads from the keyboard, so the answers are typed in by swapping
# out standard input.
sys.stdin = io.StringIO("c\nZ\nA\nB\n")
quiz.run()
print()
