import './App.css'
import Button from "./components/button/Button.jsx";
import Product from "./components/Product/Product.jsx";
import bag1 from './assets/bag_1.png'
import bag2 from './assets/bag_2.png'
import bag3 from './assets/bag_3.png'
import bag4 from './assets/bag_4.png'

function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>

            <nav>
                <Button
                    description="to the collection"
                    isDisabled={false}
                />
                <Button
                    description="shop all bags"
                    isDisabled={false}
                />
                <Button
                    description="pre-orders"
                    isDisabled={true}
                />
            </nav>
            <main>
                <Product
                    redLabel="Best seller"
                    image={bag1}
                    imgAlt="Image of a handy bag"
                    bagName="The handy bag"
                    bagPrice="400"
                />
                <Product
                    redLabel="Best seller"
                    image={bag2}
                    imgAlt="Image of a stylish bag"
                    bagName="The stylish bag"
                    bagPrice="250"
                />
                <Product
                    redLabel="New collection"
                    image={bag3}
                    imgAlt="Image of a simple bag"
                    bagName="The simple bag"
                    bagPrice="300"
                />
                <Product
                    redLabel="New collection"
                    image={bag4}
                    imgAlt="Image of a trendy bag"
                    bagName="The trendy bag"
                    bagPrice="150"
                />
            </main>
            <footer>
                <section>

                </section>
            </footer>

        </>
    )
}

export default App
