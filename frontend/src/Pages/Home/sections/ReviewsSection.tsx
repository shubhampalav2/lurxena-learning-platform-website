import { useEffect, useState } from "react";
import Slider, { type Settings } from "react-slick";
import ReactStars from "react-stars";

const ReviewsSlider = (Slider as unknown as { default?: typeof Slider }).default ?? Slider;
const ReactStarsComponent = (ReactStars as unknown as { default?: typeof ReactStars }).default ?? ReactStars;

const reviews = [
    { name: "Cody Fisher", role: "Coordination of activities improved tremendously with learning coding.", rating: 4.5, avatar: "CF" },
    { name: "Esther Howard", role: "Delicia requires manageable. Many of our people are not very organized naturally, so learn coding is a godsend!", rating: 2.5, avatar: "EH" },
    { name: "Eleanor Pena", role: "I loved recommend Lurxena courses for anyone trying to get the word out about their business. It has saved me so much time!", rating: 4, avatar: "EP" },
    { name: "Kristin Watson", role: "With Lurxena, we have finally accomplished things we have been waiting forever to get done.", rating: 4.5, avatar: "KW" },
    { name: "Jenny Wilson", role: "The lessons are clear, practical, and easy to follow at my own pace.", rating: 3, avatar: "JW" },
];

function getSlidesToShow() {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1100) return 2;
    return 4;
}

function ReviewsSection() {
    const [slidesToShow, setSlidesToShow] = useState(getSlidesToShow);

    useEffect(() => {
        const updateSlidesToShow = () => setSlidesToShow(getSlidesToShow());
        window.addEventListener("resize", updateSlidesToShow);
        return () => window.removeEventListener("resize", updateSlidesToShow);
    }, []);

    const settings: Settings = {
        dots: false,
        arrows: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 4200,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
        pauseOnHover: true,
    };

    return (
        <section className="reviews-section home-dark-section">
            <div className="home-container">
                <h2>Reviews from other learners</h2>
                <ReviewsSlider {...settings} className="reviews-slider">
                    {reviews.map(review => (
                        <article className="review-slide" key={review.name}>
                            <div className="review-card">
                                <div className="review-person"><span className="review-avatar">{review.avatar}</span><div><h3>{review.name}</h3><p>learner@lurxena.com</p></div></div>
                                <p className="review-copy">{review.role}</p>
                                <div className="review-rating">
                                    <span>{review.rating.toFixed(1)}</span>
                                    <span className="review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                                        <ReactStarsComponent count={5} value={review.rating} half edit={false} size={15} color1="#4b5260" color2="#ffd400" />
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </ReviewsSlider>
            </div>
        </section>
    );
}

export default ReviewsSection;
