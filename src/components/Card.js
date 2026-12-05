class Card {
  constructor(
    name,
    link,
    id,
    isLiked,
    isOwner,
    templateSelector,
    handleCardImageClick,
    handleDeleteConfirmCard,
    handleLikeIcon,
  ) {
    this.name = name;
    this.link = link;
    this.id = id;
    this.isLiked = isLiked;
    this.isOwner = isOwner;
    this.templateSelector = templateSelector;
    this.handleCardImageClick = handleCardImageClick;
    this.handleDeleteConfirmCard = handleDeleteConfirmCard;
    this.handleLikeIcon = handleLikeIcon;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this.templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  getCardElement() {
    this._cardElement = this._getTemplate();
    this._cardTitle = this._cardElement.querySelector(".card__title");
    this._cardImage = this._cardElement.querySelector(".card__image");
    this._cardLikeBtn = this._cardElement.querySelector(".card__like-button");
    this._cardLikeBtn.classList.toggle(
      "card__like-button_is-active",
      this.isLiked,
    );
    this._cardDeleteBtn = this._cardElement.querySelector(
      ".card__delete-button",
    );
    if (!this.isOwner) {
      this._cardDeleteBtn.remove();
    }

    this._cardTitle.textContent = this.name;
    this._cardImage.src = this.link;
    this._cardImage.alt = this.name;

    this._setEventListener();

    return this._cardElement;
  }

  _handleLikeIcon(evt) {
    this.handleLikeIcon(
      evt,
      this.id,
      this._cardLikeBtn.classList.contains("card__like-button_is-active"),
    );
  }

  _handleDeleteCardBtn() {
    this.handleDeleteConfirmCard(this.id, this._cardElement);
  }

  _handleCardImageClick(evt) {
    this.handleCardImageClick(evt);
  }

  _setEventListener() {
    this._cardImage.addEventListener("click", (evt) => {
      this._handleCardImageClick(evt);
    });

    this._cardLikeBtn.addEventListener("click", (evt) => {
      this._handleLikeIcon(evt);
    });

    this._cardDeleteBtn.addEventListener("click", (evt) => {
      this._handleDeleteCardBtn(evt);
    });
  }
}

export default Card;
