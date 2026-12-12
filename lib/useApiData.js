// lib/useApiData.js
// Loads data from our Express server once and gives back { data, loading, error }.
// Pass the full url with its query, for example "/equipment?sort=newest&limit=4".
"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function useApiData(url) {
  const [state, setState] = useState({ data: null, loading: true, error: false });

  useEffect(() => {
    let alive = true; // stops updates if the component is removed before the response arrives
    api
      .get(url)
      .then((res) => alive && setState({ data: res.data, loading: false, error: false }))
      .catch(() => alive && setState({ data: null, loading: false, error: true }));
    return () => {
      alive = false;
    };
  }, [url]);

  return state;
}