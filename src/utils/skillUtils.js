

// function to get skills blocks width
export const getSkillBlocksWidth = (width) => {
  if (width >= 501 && width <= 768) {
    return 70;
  }
  else if (width >= 769 && width <= 1024) {
    return 100;
  }
}

// function to get skills blocks height
export const getSkillBlocksHeight = (width) => {
  if (width >= 501 && width <= 768) {
    return 60;
  }
  else if (width >= 769 && width <= 1024) {
    return 60;
  }
}

// function to get gap X
export const getSkillBlocksGapX = (width) => {
  if (width >= 500 && width <= 768) {
    return 36;
  }
  else if (width >= 769 && width <= 1024) {
    return 10;
  }
}

// function to get gap Y
export const getSkillBlocksGapY = (width) => {
  if (width >= 500 && width <= 768) {
    return 0.02;
  }
  else if (width >= 769 && width <= 1024) {
    return 0.02;
  }
}

// function to get base row columns
export const getSkillBlocksRowColumns = (width) => {
  if (width >= 500 && width <= 768) {
    return 4;
  }
  else if (width >= 769 && width <= 1024) {
    return 5;
  }
}