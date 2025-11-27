import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setMemberOffline } from '../redux/slices/membersSlice';

const INACTIVITY_TIMEOUT = 10 * 60 * 1000; // 10 minutes in milliseconds

export function InactivityMonitor() {
  const dispatch = useAppDispatch();
  const members = useAppSelector((state) => state.members.members);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      members.forEach((member) => {
        const timeSinceLastActivity = now - member.lastActivity;
        
        if (timeSinceLastActivity >= INACTIVITY_TIMEOUT && member.status !== 'Offline') {
          dispatch(setMemberOffline(member.id));
        }
      });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [members, dispatch]);

  return null;
}
