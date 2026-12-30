def calculate_damage(attack: int, multiplier: float = 1.5) -> float:
    return attack * multiplier

def greet_hero(name: str, health: int) -> str:
    return f"Герой {name} — Здоровье: {health}"

# Normal calls (matching the type hints)
print(greet_hero("Омар", 100))
print(calculate_damage(20))

# Wrong types — Python still runs them at runtime!
print(greet_hero(999, "сто"))
print(calculate_damage("Удар ", 3))
