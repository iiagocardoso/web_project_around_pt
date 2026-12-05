import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForms.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";
import Api from "../components/Api.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";

const profileEdit = document.querySelector(".profile__edit-button");
const popupEdit = document.querySelector("#edit-popup");
const newCardPopup = document.querySelector("#new-card-popup");
const profileForm = popupEdit.querySelector("#edit-profile-form");
const newCardForm = newCardPopup.querySelector("#new-card-form");
const newCardBtn = document.querySelector(".profile__add-button");
const avatarEditBtn = document.querySelector(".profile__image-edit-button");
const avatarEditImageForm = document.querySelector("#edit-image-profile-form");

const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const api = new Api({
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1/",
  headers: {
    authorization: "ec372244-e4a9-4bb0-b98b-cea8245ce0e5",
    "Content-Type": "application/json",
  },
});

const handleAvatarFormSubmit = function (data) {
  editAvatarPopup.renderLoading(true);
  api
    .editAvatar(data["link"])
    .then((res) => {
      userInfo.setUserInfo(res);
      editAvatarPopup.close();
    })
    .catch((err) => {
      console.log(err);
    })
    .finally(() => {
      editAvatarPopup.renderLoading(false);
    });
};

const handleProfileFormSubmit = function (data) {
  editPopup.renderLoading(true);
  api
    .editUserInfo(data.name, data.about)
    .then((res) => {
      userInfo.setUserInfo(res);
      editPopup.close();
    })
    .catch((err) => {
      console.log(err);
    })
    .finally(() => {
      editPopup.renderLoading(false);
    });
};

const handleCardImageClick = function (evt) {
  const link = evt.target.src;
  const name =
    evt.target.parentElement.querySelector(".card__title").textContent;
  imagePopup.open({ name, link });
};

let cardIdToDelete;
let cardElementToDelete;

const handleDeleteConfirmCard = function (id, element) {
  deleteCardPopup.open();
  cardIdToDelete = id;
  cardElementToDelete = element;
};

const handleCardToDeleteSubmit = function () {
  api
    .deleteCard(cardIdToDelete)
    .then((res) => {
      cardElementToDelete.remove();
      deleteCardPopup.close();
    })
    .catch((err) => {
      console.log(err);
    });
};

const handleLikeIcon = function (evt, cardId, isLiked) {
  api.changeLikeCardStatus(cardId, !isLiked).then((res) => {
    evt.target.classList.toggle("card__like-button_is-active");
  });
};

const renderCard = function (item) {
  const isOwner = item.owner === currentUserId;
  const newCard = new Card(
    item.name,
    item.link,
    item._id,
    item.isLiked,
    isOwner,
    "#card-template",
    handleCardImageClick,
    handleDeleteConfirmCard,
    handleLikeIcon,
  );
  cardListSection.addItem(newCard.getCardElement());
};

const handleCardFormSubmit = function (data) {
  api
    .addNewCard(data["place-name"], data["link"])
    .then((res) => {
      renderCard(res);
      addCardPopup.close();
    })
    .catch((err) => {
      console.log(err);
    });
};

const profileFormValidator = new FormValidator(validationConfig, profileForm);

const cardFormValidator = new FormValidator(validationConfig, newCardForm);

const avatarImageFormValidator = new FormValidator(
  validationConfig,
  avatarEditImageForm,
);

const imagePopup = new PopupWithImage("#image-popup");

const editPopup = new PopupWithForm(
  "#edit-popup",
  handleProfileFormSubmit,
  profileFormValidator,
);

const addCardPopup = new PopupWithForm(
  "#new-card-popup",
  handleCardFormSubmit,
  cardFormValidator,
);

const deleteCardPopup = new PopupWithConfirmation(
  "#confirm-popup",
  handleCardToDeleteSubmit,
);

const editAvatarPopup = new PopupWithForm(
  "#edit-image-profile-popup",
  handleAvatarFormSubmit,
  avatarImageFormValidator,
);

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  aboutSelector: ".profile__description",
  avatarSelector: ".profile__image",
});

let cardListSection;
let currentUserId;

Promise.all([api.getUserInfo(), api.getCards()]).then(([userData, cards]) => {
  currentUserId = userData._id;
  cardListSection = new Section(
    {
      items: cards,
      renderer: renderCard,
    },
    ".cards__list",
  );
  userInfo.setUserInfo(userData);
  cardListSection.renderItems();
});

profileFormValidator.setEventListeners();
cardFormValidator.setEventListeners();
avatarImageFormValidator.setEventListeners();

profileEdit.addEventListener("click", function () {
  handleOpenEditModal();
});

const handleOpenEditModal = function () {
  editPopup.setInputValues(userInfo.getUserInfo());
  editPopup.open();
  profileFormValidator.resetValidation();
};

newCardBtn.addEventListener("click", function () {
  addCardPopup.open();
});

avatarEditBtn.addEventListener("click", function () {
  editAvatarPopup.open();
  avatarImageFormValidator.resetValidation();
});
