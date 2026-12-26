from typing import List

def read_integers() -> List[int]:
    lines = input()
    strings = lines.split(',')
    input_list = []

    for s in strings:
        input_list.append(int(s))

    return input_list

# do not modify the code below
print(read_integers())
print(read_integers())
print(read_integers())
