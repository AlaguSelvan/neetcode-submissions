from typing import List

def count_unique_words(words: List[str]) -> int:
    my_set = set()
    unique_words = len(words)
    for word in words:
        if word not in my_set:
            my_set.add(word)
        else:
            unique_words -= 1
    return unique_words

# do not modify code below this line
print(count_unique_words(["hello", "world", "hello", "goodbye"]))
print(count_unique_words(["hello", "world", "i", "am", "world"]))
print(count_unique_words(["hello", "hello", "hello"]))
print(count_unique_words([]))
