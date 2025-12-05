// src/api/subscriptions.js
import API from "../api";

export const getSubscriptions = async () => {
  const { data } = await API.get("/subscriptions");
  return data;
};

export const addSubscription = async (subData) => {
  const { data } = await API.post("/subscriptions", subData);
  return data;
};

export const deleteSubscription = async (id) => {
  const { data } = await API.delete(`/subscriptions/${id}`);
  return data;
};

export const remindSubscription = async (id) => {
  const { data } = await API.post(`/subscriptions/${id}/remind`);
  return data;
};
