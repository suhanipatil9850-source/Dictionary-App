import requests

def get_meaning(word):
    url = f"https://api.dictionaryapi.dev/api/v2/entries/en/{word}"

    response = requests.get(url)

    if response.status_code == 200:
        data = response.json()

        meaning = data[0]["meanings"][0]
        definition = meaning["definitions"][0]["definition"]

        print("\n📖 Dictionary Result\n")
        print("Word:", word)
        print("Part of Speech:", meaning["partOfSpeech"])
        print("Meaning:", definition)

    else:
        print("❌ Word not found!")

word = input("Enter a word: ")
get_meaning(word)