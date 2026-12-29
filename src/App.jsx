
import { useState, useCallback, useEffect } from 'react'

function App() {
  const [length, setLength] = useState(12)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const [generatedString, setGeneratedString] = useState('')

  const generateString = useCallback(() => {
    let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (includeNumbers) {
      characters += '0123456789'
    }

    if (includeSymbols) {
      characters += '!@#$%^&*()_+-=[]{}'
    }

    let result = ''

    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      )
    }

    setGeneratedString(result)
  }, [length, includeNumbers, includeSymbols])

  useEffect(() => {
    generateString()
  }, [generateString])

  const copyString = () => {
    navigator.clipboard.writeText(generatedString)
      .then(() => alert('String copied successfully!'))
      .catch(() => alert('Unable to copy string.'))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-2">
          Random String Generator
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Generate random strings easily
        </p>

        <div className="bg-gray-100 rounded-lg p-4 mb-6 break-all text-center">
          <p className="text-lg font-semibold text-gray-800">
            {generatedString}
          </p>
        </div>

        <label className="block font-semibold mb-2">
          String Length: {length}
        </label>

        <input
          type="range"
          min="4"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-indigo-600 mb-6"
        />

        <div className="space-y-3 mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            Include Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            Include Symbols
          </label>
        </div>

        <div className="flex gap-3">
          <button
            onClick={generateString}
            className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
          >
            Generate
          </button>

          <button
            onClick={copyString}
            className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
          >
            Copy
          </button>
        </div>

      </div>
    </div>
  )
}

export default App
