// src/App.tsx
import ActionButtons from './components/ActionButtons'
import ButtonDemo from './components/ButtonDemo'
import InfoCard from './components/InfoCard'
import NameInput from './components/NameInput'
import TypographyDemo from './components/TypographyDemo'

function App() {
  return (
    <>
      <fieldset>
        <legend>正確使用 Button 元件</legend>
        <ButtonDemo />
      </fieldset>
      <fieldset>
        <legend>正確使用 TextField 元件</legend>
        <NameInput />
      </fieldset>
      <fieldset>
        <legend>MUI Card 結構範例</legend>
        <InfoCard />
      </fieldset>
      <fieldset>
        <legend>Icon 與 Button 的正確組合</legend>
        <ActionButtons />
      </fieldset>
      <fieldset>
        <legend>Typography 元件的正確使用</legend>
        <TypographyDemo />
      </fieldset>

    </>
  )
}

export default App
