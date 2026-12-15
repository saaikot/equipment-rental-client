// lib/useApiData.js
// Loads data from our Express server and gives back { data, loading, error }.
// When the url changes (new filter, new page) it shows the loading state again.
"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function useApiData(url) {
  // We remember which url the stored result belongs to
  const [state, setState] = useState({ url: null, data: null, error: false });

  useEffect(() => {
    let alive = true; // ignore the response if the component was removed or the url changed
    api
      .get(url)
      .then((res) => alive && setState({ url, data: res.data, error: false }))
      .catch(() => alive && setState({ url, data: null, error: true }));
    return () => {
      alive = false;
    };
  }, [url]);

  // If the stored result is for an older url, we are still loading the new one
  const loading = state.url !== url;
  return { data: loading ? null : state.data, loading, error: !loading && state.error };
}