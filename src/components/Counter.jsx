import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "../redux/features/counter/counterSlice";


const Counter = () => {

  const count = useSelector((state) => state. counter.value )
  const dispatch = useDispatch()

  const handleI = () => {
    dispatch(increment())
  }

  const handleD = () => {
    dispatch(decrement())
  }


  const handleBy = (number) => {
    dispatch(incrementByAmount(number))
  }
  return (
    <div className="flex flex-col justify-center items-center min-h-screen ">
      <h3 className="text-black text-2xl font-bold mb-6"> Redux Counter</h3>

      <div className=" flex items-center gap-6">
        <button onClick={handleI} className="text-xl bg-green-500 px-6 py-2 rounded-lg text-white ">+</button>
        <span className="text-black font-bold text-2xl">{count}</span>
        <button onClick={handleD} className="text-xl bg-green-500 px-6 py-2 rounded-lg text-white ">-</button>
        <button onClick={() =>handleBy(5)} className="text-xl bg-green-500 px-6 py-2 rounded-lg text-white ">IncrementBy 5</button>
      </div>
    </div>
  )
}

export default Counter