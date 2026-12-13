from employee import Employee

staff = [
    Employee("Ada", "engineer", 6_500_000, 7),
    Employee("Grace", "manager", 8_000_000, 3),
    Employee("Linus", "contractor", 9_000_000, 1),
    Employee("Tim", "apprentice", 2_200_000, 0),
]

for hit_target in (True, False):
    print(f"company hit target: {hit_target}")
    for e in staff:
        try:
            print(
                f"  {e.name:<6} {e.role:<10} leave {e.annual_leave_days():>2} days  "
                f"bonus £{e.bonus_pence(hit_target) / 100:>9,.2f}  "
                f"expense limit £{e.expense_limit_pence() / 100:,.0f}"
            )
        except ValueError as err:
            print(f"  {e.name:<6} error: {err}")
