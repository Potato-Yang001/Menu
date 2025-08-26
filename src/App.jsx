// ⬇️ is component
function MenuItem({ name, price, nutritionalInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionalInfo={nutritionalInfo} />
      </p>
    </>
  )
}
// ⬇️ is component
function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  )
}
// ⬇️ is variable
const friedChicken = (
  <>
    <MenuItem
      name="2 pc 🍗 Fried Chicken Set"
      price="RM 10.00"
      nutritionalInfo={{ calories: "540 kcal", protein: "31g", carbs: "35g", fats: "29g" }}
    />
    <MenuItem
      name="6 pieces Nugget"
      price="RM 6.00"
      nutritionalInfo={{ calories: "270 kcal", protein: "13g", carbs: "16g", fats: "16g" }}
    />
  </>
)

const desserts = (
  <>
    <MenuItem
      name="🍦Sundae cone"
      price="RM5.00"
      nutritionalInfo={{ calories: "207 kcal", protein: "2g", carbs: "33g", fats: "6g" }}
    />
    <MenuItem
      name="🍨Banana Boat"
      price="RM7.00"
      nutritionalInfo={{ calories: "430 kcal", protein: "5g", carbs: "10g", fats: "91g" }}
    />
  </>
)

function NutritionalInfo({ nutritionalInfo }) {
  return (
    <div>
      <p>Calories: {nutritionalInfo?.calories}</p>
      <p>Protein: {nutritionalInfo?.protein}</p>
      <p>Carbs: {nutritionalInfo?.carbs}</p>
      <p>Fats: {nutritionalInfo?.fats}</p>
    </div>
  )
}


function App() {
  return <>
    <h1>Bla Blur Yang Fried Chicken</h1>
    <Category title="Fried Chicken Saver Deals" foods={friedChicken} />
    <Category title="All Day Cool" foods={desserts} />
  </>
}

export default App