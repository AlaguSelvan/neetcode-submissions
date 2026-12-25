from typing import List # this is used to add type hints for List type

def get_sum(nums: List[int]) -> int:
    total_sum = 0
    for element in nums:
        total_sum += element
    return total_sum

def get_min(nums: List[int]) -> int:
    min_result = 99999999999
    for element in nums:
        min_result = min(min_result, element)
    return min_result

def get_max(nums: List[int]) -> int:
    max_result = -1
    for element in nums:
        max_result = max(max_result, element)
    return max_result

# do not modify below this line
print(get_sum([1, 2, 3, 4, 5]))
print(get_sum([5, 4, 5, 6]))

print(get_min([7, 3, 4, 5]))
print(get_min([5, 4, 5, 6]))

print(get_max([7, 3, 4, 5]))
print(get_max([5, 4, 5, 6]))
