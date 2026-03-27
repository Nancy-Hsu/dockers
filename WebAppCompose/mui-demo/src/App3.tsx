// src/App3.tsx
import BasicGridLayout from "./components/BasicGridLayout"
import GridSpacingExample from "./components/GridSpacingExample"
import ResponsiveGrid from "./components/ResponsiveGrid"
import GridAlignment from "./components/GridAlignment"
import AutoLayoutGrid from "./components/AutoLayoutGrid"
function App() {
  return (
    <>
      <fieldset>
        <legend>Basic Grid Layout</legend>
        <BasicGridLayout />
      </fieldset>
      <fieldset>
        <legend>Grid spacing</legend>
        <GridSpacingExample />
      </fieldset>
      <fieldset>
        <legend>Responsive Grid</legend>
        <ResponsiveGrid />
      </fieldset>
      <fieldset>
        <legend>Grid Alignment</legend>
        <GridAlignment />
      </fieldset>
      <fieldset>
        <legend>Auto Layout Grid</legend>
        <AutoLayoutGrid />
      </fieldset>
    </>
  )
}

export default App
