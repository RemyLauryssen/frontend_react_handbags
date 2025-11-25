function Product({redLabel, image, imgAlt, bagName, bagPrice}) {
    return (
        <article>
            <span>{redLabel}</span>
            <img src={image} alt={imgAlt}/>
            <p>{bagName}</p>
            <h4>€ {bagPrice},-</h4>
        </article>
    );
}

export default Product;