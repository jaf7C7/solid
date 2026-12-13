class Employee:
    def __init__(self, name: str, role: str, salary_pence: int, years_service: int):
        self.name = name
        self.role = role
        self.salary_pence = salary_pence
        self.years_service = years_service

    def annual_leave_days(self) -> int:
        if self.role == "engineer":
            return 25 + min(self.years_service, 5)
        elif self.role == "manager":
            return 28
        elif self.role == "contractor":
            return 0
        raise ValueError(f"unknown role {self.role!r}")

    def bonus_pence(self, company_hit_target: bool) -> int:
        if self.role == "engineer":
            return self.salary_pence * 10 // 100 if company_hit_target else 0
        elif self.role == "manager":
            base = self.salary_pence * 15 // 100
            return base if company_hit_target else base // 3
        elif self.role == "contractor":
            return 0
        raise ValueError(f"unknown role {self.role!r}")

    def expense_limit_pence(self) -> int:
        if self.role == "manager":
            return 500_000
        elif self.role in ("engineer", "contractor"):
            return 50_000
        raise ValueError(f"unknown role {self.role!r}")
