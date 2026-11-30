import {numToSymbol, RecipeUnits} from "../constants.ts";
import './Recipe.sass'
import {MyHeader1, MyHeader2, MyLink, MyOuter, MyText} from "./SingleProjectComponents.tsx";

type IngredientsProps = {
  count?: number;
  unit?: RecipeUnits;
  item: string;
}
type RecipeProps = {
  title: string;
  originalRecipe?: string;
  note?: string;
  ingredients: IngredientsProps[];
  instructions: string[];
}

const tableCheckmark = () =>
  <td><input type={'checkbox'}/></td>

export const MyIngredient = ({count, unit, item}: IngredientsProps) =>
  <tr>
    {tableCheckmark()}
    <td className={'recipe-amount'}><p>{numToSymbol(count)}</p></td>
    <td className={'recipe-amount'}><p>{unit}</p></td>
    <td><p>{item}</p></td>
  </tr>

export const MyInstruction = (text: string) =>
  <tr>
    {tableCheckmark()}
    <td><p>{text}</p></td>
  </tr>

export const MyRecipe = ({title, originalRecipe, note, instructions, ingredients}: RecipeProps) =>
  <MyOuter>
    <MyHeader1>{title}</MyHeader1>
    {originalRecipe ? <MyLink href={originalRecipe}>Original recipe</MyLink> : <></>}
    {note ? <MyText>{note}</MyText> : <></>}
    <MyHeader2>Ingredients</MyHeader2>
    <table className={'recipe-table'}>
      {ingredients.map(MyIngredient)}
    </table>
    <MyHeader2>Instructions</MyHeader2>
    <table className={'recipe-table'}>
      {instructions.map(MyInstruction)}
    </table>
  </MyOuter>