import React, { useEffect, useMemo, useState } from "react";
import { readScopedCartItems, writeScopedCartItems } from "../../utils/scopedCartStorage";
import {
  readScopedFavoriteItems,
  writeScopedFavoriteItems,
} from "../../utils/scopedFavoritesStorage";

const Cards = ({
  img,
  price,
  oldPrice,
  tolash,
  discription,
  reyting,
  gaps,
  dates = "Ertaga",
  like,
}) => {
  const MIN_QTY = 1;
  const MAX_QTY = 100;
  const clampQuantity = (value) =>
    Math.min(MAX_QTY, Math.max(MIN_QTY, Number(value) || MIN_QTY));

  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const basePrice = useMemo(() => {
    const numericValue = Number(String(price ?? "").replace(/\D/g, ""));
    return Number.isFinite(numericValue) ? numericValue : 0;
  }, [price]);

  const formatPrice = (value) => {
    return value.toLocaleString("ru-RU");
  };

  const totalPrice = basePrice * count;
  const itemId = `${img}-${discription}`;

  useEffect(() => {
    const syncFavoriteState = () => {
      const favoriteItems = readScopedFavoriteItems();
      setIsLiked(favoriteItems.some((item) => item.id === itemId));
    };

    syncFavoriteState();
    window.addEventListener("favorites-updated", syncFavoriteState);
    window.addEventListener("storage", syncFavoriteState);
    return () => {
      window.removeEventListener("favorites-updated", syncFavoriteState);
      window.removeEventListener("storage", syncFavoriteState);
    };
  }, [itemId]);

  const toggleFavorite = () => {
    const favoriteItems = readScopedFavoriteItems();
    const exists = favoriteItems.some((item) => item.id === itemId);

    if (exists) {
      const filtered = favoriteItems.filter((item) => item.id !== itemId);
      writeScopedFavoriteItems(filtered);
      setIsLiked(false);
      return;
    }

    const nextItems = [
      ...favoriteItems,
      {
        id: itemId,
        img,
        discription,
        price: basePrice,
        oldPrice,
      },
    ];

    writeScopedFavoriteItems(nextItems);
    setIsLiked(true);
  };

  const addToCartFromModal = () => {
    const cartItems = readScopedCartItems();
    const existingItem = cartItems.find((item) => item.id === itemId);

    if (existingItem) {
      const nextItems = cartItems.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: clampQuantity(Number(item.quantity || MIN_QTY) + count),
            }
          : item
      );
      writeScopedCartItems(nextItems);
    } else {
      const nextItems = [
        ...cartItems,
        {
          id: itemId,
          img,
          discription,
          price: basePrice,
          oldPrice,
          quantity: clampQuantity(count),
        },
      ];
      writeScopedCartItems(nextItems);
    }
    setIsOpen(false);
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            setIsOpen(true);
          }
        }}
      className="h-full rounded-xl bg-white shadow-md overflow-hidden font-sans flex flex-col"
    >
      {/* Image */}
      <div className="relative">
        <button
          className="absolute top-2 right-2 z-10 bg-white/80 p-1 rounded-full"
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite();
          }}
          aria-label="Saralash"
        >
          <img
            className="w-6 h-6"
            src={
              isLiked || like
                ? "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDJhZmYiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMiA5LjVhNS41IDUuNSAwIDAgMSA5LjU5MS0zLjY3Ni41Ni41NiAwIDAgMCAuODE4IDBBNS40OSA1LjQ5IDAgMCAxIDIyIDkuNWMwIDIuMjktMS41IDQtMyA1LjVsLTUuNDkyIDUuMzEzYTIgMiAwIDAgMS0zIC4wMTlMNSAxNWMtMS41LTEuNS0zLTMuMi0zLTUuNSIvPjwvc3ZnPg=="
                : "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMiA5LjVhNS41IDUuNSAwIDAgMSA5LjU5MS0zLjY3Ni41Ni41NiAwIDAgMCAuODE4IDBBNS40OSA1LjQ5IDAgMCAxIDIyIDkuNWMwIDIuMjktMS41IDQtMyA1LjVsLTUuNDkyIDUuMzEzYTIgMiAwIDAgMS0zIC4wMTlMNSAxNWMtMS41LTEuNS0zLTMuMi0zLTUuNSIvPjwvc3ZnPg=="
            }
            alt=""
          />
        </button>

        <img src={img} alt="Product" className="w-full h-77.25 object-cover" />
      </div>

      {/* Content */}
      <div className="p-3 flex-1 flex flex-col gap-1">
        {/* Price */}
        <div className="flex items-center gap-1 text-purple-600 font-bold text-lg">
          {price} so'm
          <span className="inline-flex">
            <img
              className="w-5 h-5"
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxMTAwZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMTQiIHg9IjIiIHk9IjUiIHJ4PSIyIi8+PGxpbmUgeDE9IjIiIHgyPSIyMiIgeTE9IjEwIiB5Mj0iMTAiLz48L3N2Zz4="
              alt=""
            />
          </span>
        </div>

        {/* Old price (joy doim band bo'lsin) */}
        <div className="min-h-[20px] text-gray-400 text-sm">
          {oldPrice ? (
            <span className="line-through">{oldPrice} so'm</span>
          ) : (
            <span className="invisible">0 so'm</span>
          )}
        </div>

        {/* Monthly */}
        <div className="w-fit bg-yellow-300 text-black text-xs px-2 py-[2px] rounded">
          {tolash} so'm/oyiga
        </div>

        {/* Title (2 qatordan oshmasin) */}
        <p className="text-sm text-gray-800 line-clamp-2 min-h-[40px]">
          {discription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm text-gray-600">
          ⭐ <span>{reyting}</span>
          <span className="text-gray-400">({gaps} sharhlar)</span>
        </div>

        {/* Button pastga yopishadi */}
        <button
          onClick={(event) => {
            event.stopPropagation();
            setIsOpen(true);
          }}
          className="mt-auto w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
        >
          <img
            className="w-5 h-5"
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTUgMTEtMSA5Ii8+PHBhdGggZD0ibTE5IDExLTQtNyIvPjxwYXRoIGQ9Ik0yIDExaDIwIi8+PHBhdGggZD0ibTMuNSAxMSAxLjYgNy40YTIgMiAwIDAgMCAyIDEuNmg5LjhhMiAyIDAgMCAwIDItMS42bDEuNy03LjQiLz48cGF0aCBkPSJNNC41IDE1LjVoMTUiLz48cGF0aCBkPSJtNSAxMSA0LTciLz48cGF0aCBkPSJtOSAxMSAxIDkiLz48L3N2Zz4="
            alt=""
          />
          {dates}
        </button>
      </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-xl grid md:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-gray-100 p-4 md:p-6">
              <img
                src={img}
                alt={discription}
                className="w-full h-[300px] md:h-[500px] object-contain rounded-xl bg-white"
              />
            </div>

            <div className="p-5 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg md:text-2xl font-bold text-gray-900">
                  {discription}
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-full bg-gray-100 text-gray-700"
                  aria-label="Yopish"
                >
                  x
                </button>
              </div>

              <p className="mt-4 text-4xl font-extrabold text-violet-600">
                {formatPrice(totalPrice)} so'm
              </p>
              <p className="mt-2 text-gray-500 text-sm">
                Dona narxi: {formatPrice(basePrice)} so'm
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => setCount((prev) => Math.max(1, prev - 1))}
                  className="w-12 h-12 rounded-xl bg-gray-200 text-2xl font-bold"
                >
                  -
                </button>
                <span className="w-14 text-center text-xl font-semibold">
                  {count}
                </span>
                <button
                  onClick={() =>
                    setCount((prev) => clampQuantity(prev + 1))
                  }
                  disabled={count >= MAX_QTY}
                  className="w-12 h-12 rounded-xl bg-violet-600 text-white text-2xl font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={addToCartFromModal}
                className="mt-8 w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl text-lg font-semibold"
              >
                Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cards;
