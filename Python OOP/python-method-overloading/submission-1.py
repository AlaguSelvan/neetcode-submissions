class TextProcessor:
    # Implement method overloading for format_text method
    def format_text(self, *args: str) -> str:
        text_count = len(args)

        if text_count == 1:
            return args[0].upper()

        result = ""
        for text in args:
            result += text

        return result

# Don't modify the code below
processor = TextProcessor()
print(processor.format_text("hello"))
print(processor.format_text("hello", "world"))
