import Header from "../components/header";
import Navbar from "../components/navbar";
import SignIn from "../components/signIn"

const Home =({setToken}) => {
    return (
        <>
        < Navbar setToken={setToken} />
        <Header />
        
        </>
    )
}
export default Home;