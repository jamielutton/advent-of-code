const knownCharacters = ['r', 'o', 'y', 'g', 'b', 'v'] as const
type KnownCharacter = (typeof knownCharacters)[number]

// Type representing a sequence of characters that could be repeated to make the full barcode
// Elements consist of a char which must be either a known character or an illegible one (`?`)
// If the char at a certain position in the test string is illegible, then store an optional `enforcement` alongside it
// The `enforcement` stores the value that that char must have in order to match a known character at the corresponding
// position in the barcode
type TestString = (
  | {
      char: KnownCharacter
    }
  | {
      char: '?'
      enforcement?: KnownCharacter
    }
)[]

export function shortestSequence(barcode: string): string {
  // If there are n distinct known characters in the barcode, the shortest sequence must contain at least n characters
  const minLength =
    new Set(barcode.split('').filter((char) => char !== '?')).size || 1

  for (
    let testStringLength = minLength;
    testStringLength < barcode.length;
    testStringLength++
  ) {
    // Build a substring starting from the beginning of the barcode
    const testString: TestString = barcode
      .substring(0, testStringLength)
      .split('')
      .map<TestString[number]>((char) => {
        return { char: char as KnownCharacter | '?' }
      })

    if (testStringIsValid(testString, barcode)) {
      return testString
        .map((char) => {
          if (char.char === '?') {
            return char.enforcement ?? knownCharacters[0]
          }

          return char.char
        })
        .join('')
    }

    function testStringIsValid(testString: TestString, barcode: string) {
      for (let i = 0; i < barcode.length; i++) {
        // Compare the character at position i in the barcode with the corresponding character from the test string,
        // after being repeated
        const barcodeChar = barcode[i]
        const testStringChar = testString[i % testString.length]

        if (testStringChar.char !== '?') {
          // If the barcode and the character from the test string are both known and both differ, this test string is invalid
          if (barcodeChar !== '?' && testStringChar.char !== barcodeChar) {
            return false
          }
          // Otherwise the characters are known and match, so can continue to next character to check
          continue
        }

        // Now the test string character is not known
        if (barcodeChar !== '?') {
          // Check whether the test string character at this position is already enforced to be a certain character to
          // match the barcode. If it does, and the enforced character differs from the current one, then this test
          // string is invalid
          if (
            testStringChar?.enforcement &&
            testStringChar.enforcement !== barcodeChar
          ) {
            return false
          } else {
            // Otherwise, if there is no enforced character yet, set it for this wildcard character in the test string
            testStringChar.enforcement = barcodeChar as KnownCharacter
          }
        }
      }

      return true
    }
  }

  // Shouldn't get to here, but as a fallback, return original string with all ? replaced by arbitrary choice (r) to
  // satisfy type definition
  return barcode.replaceAll('?', 'r')
}

export function part1(input: string): number {
  return input
    .split('\n')
    .map((barcode) => shortestSequence(barcode).length)
    .reduce((acc, curr) => acc + curr)
}

export function part2(input: string): number {
  return shortestSequence(input.split('\n').join('')).length
}
