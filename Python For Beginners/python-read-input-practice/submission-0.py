def add_two_numbers() -> int:
    input_one = input()
    char = input_one.split(',')
    total = 0
    for int_values in char:
        total += int(int_values)
    return total


# do not modify below this line
print(add_two_numbers())
print(add_two_numbers())
print(add_two_numbers())
print(add_two_numbers())
