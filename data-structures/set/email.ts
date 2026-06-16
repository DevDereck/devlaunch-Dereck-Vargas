const getFormattedName = (username: string): string => {
  const names = username.replace('.', ' ').split(' ')

  return names.reduce((text, word, i) => {
    const capitalizeFirstLetter = word[0].toUpperCase()
    const wordsAfterFirstLetter = word.slice(1)
    const name = capitalizeFirstLetter + wordsAfterFirstLetter
    const space = i < names.length - 1 ? ' ' : ''

    return text + name + space
  }, '')
} 

const processEmails = (emails:string[]) => {
  // const uniqueEmails = Array.from(new Set(emails))
  const uniqueEmails = [...new Set(emails)] // el set no permite elementos duplicados, por lo que se eliminan automáticamente]
  
  return uniqueEmails.map(email => {
    const [username, domain] = email.split('@') // separamos el username del dominio usando split
    const message = `Hello ${getFormattedName(username)}. Thank you for being part of our community!`

    return {
      email,
      message
    }
  })
}


const emails = [
  'dereck.vargas@outlook.com',
  'marifer.solis@outlook.com',
  'didier.meza@gmail.com',
  'dereck.vargas@outlook.com',
  'marifer.solis@outlook.com',
  'monse.vargas@gmail.com',
  'raquel.sibaja@gmail.com'
]


console.log(processEmails(emails))