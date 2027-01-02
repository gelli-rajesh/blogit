import React from "react";

import { Link } from "react-router-dom";

const Card = ({ post }) => {
  const { id, title, description, created_at: createdAt } = post;

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <article className="border-b border-gray-200 py-6 last:border-b-0">
      <Link to={`/posts/${id}`}>
        <h2 className="mb-2.5 text-2xl font-bold text-gray-900 transition-colors hover:text-blue-600">
          {title}
        </h2>
      </Link>
      <p className="mb-3 line-clamp-2 text-base leading-relaxed text-gray-600">
        {description}
      </p>
      {formattedDate && (
        <time
          className="block text-xs font-medium text-gray-500"
          dateTime={createdAt}
        >
          {formattedDate}
        </time>
      )}
    </article>
  );
};

export default Card;
