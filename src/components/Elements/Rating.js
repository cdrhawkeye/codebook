export const Rating = ({ rating }) => {
    const stars = Array(5).fill(false);
    let i = 0;
    for (i; i < rating; i++) {
        stars[i] = true;
    }
    return (
        <>
            {
                stars.map((isStar, index) => (
                    <span key={index} className={`text-lg bi text-yellow-500 mr-1 ${isStar ? "bi-star-fill" : "bi-star"}`}></span>
                ))
            }
        </>
    )
}
