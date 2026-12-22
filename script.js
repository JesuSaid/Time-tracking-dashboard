const buttons = document.querySelectorAll('button[data-timeframe]')
const statBlocks = document.querySelectorAll('.tracker-card__stats')

function updateStatistics(period) {
    statBlocks.forEach((block) => {
        const blockTimeframe = block.dataset.timeframe
        block.hidden = blockTimeframe != period
    })

    buttons.forEach((button) => {
        const buttonTimeframe = button.dataset.timeframe
        const isSelected = buttonTimeframe === period
        button.setAttribute('aria-pressed', String(isSelected))
    })
}

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const selectedTimeframe = btn.dataset.timeframe
        updateStatistics(selectedTimeframe)
    })
})