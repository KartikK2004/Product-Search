import React from 'react';
import './Blog.css';

const Blog = () => {

    const title = "10 Tips for Effective Time Management";
    const author = "John Doe";
    const description =
        "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
    const image = "https://via.placeholder.com/150";

    return (
        <div
            className="blog-container"
            style={{
                backgroundColor: "#f4f4f4",
                padding: "20px"
            }}
        >
            <h1 style={{ color: "blue" }}>{title}</h1>

            <h3 style={{ color: "gray" }}>
                Author: {author}
            </h3>

            <p style={{ fontSize: "18px" }}>
                {description}
            </p>

            <img src={image} alt="Blog Thumbnail" />
        </div>
    );
};

export default Blog;