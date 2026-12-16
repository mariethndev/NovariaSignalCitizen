import { useEffect, useState } from "react";
import {
  getSignalementById,
  getSignalements,
  getStatistics,
  updateSignalementStatus,
} from "../api/service";
import { ErrorAPI } from "../api/client";
import type {
  FiltresSignalement,
  Signalement,
  SignalementDetail,
  Statistics,
  StatusSignalement,
} from "../domain/signalement";

export function useStatistics() {
  const [data, setData] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  function refetch() {
    setReloadKey((n) => n + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      // Clean loading and error if old errors stay
      setLoading(true);
      setError(null);
      try {
        const apiData = await getStatistics(controller.signal);
        setData(apiData);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        if (err instanceof ErrorAPI) {
          setError(err.message);
        } else {
          setError("Impossible de se connecter au serveur");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  return { data, loading, error, refetch };
}

function useDebounce<T>(value: T, delay = 1000): T {
  const [data, setData] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setData(value), delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return data
}

export function useSignalement(filtres: FiltresSignalement = {}) {
  const [data, setData] = useState<Signalement[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  function refetch() {
    setReloadKey((n) => n + 1);
  }

  const debouncedQ = useDebounce(filtres.q, 1000)

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const apiData = await getSignalements(
          { district: filtres.district, status: filtres.status, q: debouncedQ },
          controller.signal,
        );
        setData(apiData.items);
        setCount(apiData.count);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        if (err instanceof ErrorAPI) {
          setError(err.message);
        } else {
          setError("Impossible de se connecter au serveur");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      controller.abort();
    };
  }, [filtres.district, filtres.status, debouncedQ, reloadKey]);

  return { data, count, loading, error, refetch };
}

export function useSignalementDetails(id: number | null) {
  const [data, setData] = useState<SignalementDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [updating, setUpdating] = useState<boolean>(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  async function changeStatus(newStatus: StatusSignalement): Promise<boolean> {
    if (id === null) {
      return false;
    }
    setUpdating(true);
    setUpdateError(null);
    try {
      const updated = await updateSignalementStatus(id, newStatus);
      setData(updated);
      return true;
    } catch (err) {
      if (err instanceof ErrorAPI) {
        setUpdateError(err.message);
      } else {
        setUpdateError("Impossible de se connecter au serveur");
      }
      return false;
    } finally {
      setUpdating(false);
    }
  }

  function refetch() {
    setReloadKey((n) => n + 1);
  }

  useEffect(() => {
    if (id === null) {
      return;
    }

    const currentId = id;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      setUpdateError(null);
      try {
        const apiData = await getSignalementById(currentId, controller.signal);
        setData(apiData);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        if (err instanceof ErrorAPI) {
          setError(err.message);
        } else {
          setError("Impossible de se connecter au serveur");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      controller.abort();
    };
  }, [id, reloadKey]);
  return {
    data: id === null ? null : data,
    loading: id === null ? false : loading,
    error: id === null ? null : error,
    updating,
    updateError: id === null ? null : updateError,
    changeStatus,
    refetch,
  };
}
