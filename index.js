const myForm = document.querySelector('#myform')
const seedColor = document.querySelector('#seedColor')
const colorScheme = document.querySelector('#colorScheme')
const colorBox = document.querySelector('#colorBox')


myForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const seedColorValue = seedColor.value.slice(1)
    const colorSchemeValue = colorScheme.value
    
    const inputData = {
        hex: seedColorValue,
        mode: colorSchemeValue
    }
    
    fetch(`https://www.thecolorapi.com/scheme?hex=${inputData.hex}&mode=${inputData.mode}&count=5`)
        .then(res => res.json())
        .then(data => {
             let datas = data.colors
             let html = ''
            for(let color of datas) {
                html += `
                <div class="colorcopy" data-hex="${color.hex.value}">
                    <img src='${color.image.bare}' alt='' class='imgbox'>
                    <p>${color.hex.value}</p>
                </div>
                `
            }
            colorBox.innerHTML = html
        })
      
})

// copy hex values

colorBox.addEventListener('click', (e) => {
    const colorCopy = e.target.closest('.colorcopy')

    if (!colorCopy) return

    const hexValue = colorCopy.dataset.hex

    navigator.clipboard.writeText(hexValue)

    alert(`${hexValue} copied!`)
})