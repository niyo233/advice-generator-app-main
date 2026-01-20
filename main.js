const Api = 'https://api.adviceslip.com'

const adviceId = document.querySelector('.advice-id')
const adviceText = document.querySelector('.advice-text')
const btn = document.querySelector('.dice-button')

async function getAdvice() {
  // 1. Show loading text while we wait
  adviceId.textContent = "Loading..."
  adviceText.textContent = "Getting advice..."

  try {
    // 2. Ask the API for advice
    const response = await fetch("https://api.adviceslip.com/advice")

    // 3. Convert the response into JavaScript data
    const data = await response.json()

    // 4. Show the advice ID
    adviceId.textContent = "ADVICE #" + data.slip.id

    // 5. Show the advice text
    adviceText.textContent = '"' + data.slip.advice + '"'

  } catch (error) {
    // 6. Show an error message if something goes wrong
    adviceId.textContent = "Error"
    adviceText.textContent = "Could not load advice 😢"
    console.error(error)
  }
}

// 7. Run the function when the button is clicked
btn.addEventListener("click", getAdvice)


// async function getAdvice() {
//   try {
//     const response = await fetch(`${Api}/advice`, { cache: 'no-cache' })
//     const data = await response.json()
//     adviceId.textContent = `ADVICE #${data.slip.id}`
//     adviceText.textContent = `"${data.slip.advice}"`
//   } catch (error) {
//     console.error('Error fetching advice:', error)
//   } 
// }

// btn.addEventListener('click', getAdvice)