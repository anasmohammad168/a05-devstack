import logo from "../../assets/logo-text.png"

const Navbar = () => {
    return (
        <nav className=" bg-white text-page">
            <div className="container mx-auto h-20 flex justify-between items-center">
                <div>
                    <a className="flex items-center" href="#">
                       <img className="h-9 w-auto" src={logo} alt="" />
                    </a>
                </div>
                <ul className="flex justify-center items-center gap-4">
                    <li>
                        <a href="#" className="hover:text-pink-600 transition" >Home</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-pink-600 transition">Technologies</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-pink-600 transition">Projects</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-pink-600 transition">About</a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-pink-600 transition">Contact</a>
                    </li>
                </ul>
                <div className="flex items-center gap-3">
  <a href="#" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition">
    Sign In
  </a>
  <a href="#" className="px-6 py-2.5 rounded-full bg-pink-600 text-white text-sm font-semibold hover:bg-pink-700 transition">
    Sign Up
  </a>
</div>
            </div>
        </nav>
    );
};

export default Navbar;