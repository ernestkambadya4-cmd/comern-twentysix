package je.site.timeflow;

import android.app.*;
import android.content.Intent;
import android.media.*;
import android.net.Uri;
import android.os.IBinder;
import java.io.File;

public class Ring extends Service {
    static String title;
    private MediaPlayer player;

    @Override public int onStartCommand(Intent i, int flags, int startId) {
        String action = i == null ? null : i.getAction();
        if ("stop".equals(action) || "snooze".equals(action)) {
            if ("snooze".equals(action)) Alarms.set(this, 999, System.currentTimeMillis() + 300000, i.getStringExtra("title"));
            stopSelf();
            return START_NOT_STICKY;
        }
        title = i == null ? "Reminder" : i.getStringExtra("title");
        Intent screen = new Intent(this, AlarmScreen.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        PendingIntent full = PendingIntent.getActivity(this, 1, screen,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        getSystemService(NotificationManager.class).createNotificationChannel(
                channel());
        startForeground(1, new Notification.Builder(this, "alarm2")
                .setFullScreenIntent(full, true).setContentIntent(full)
                .setVisibility(Notification.VISIBILITY_PUBLIC).setOngoing(true)
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setContentTitle(title).setCategory(Notification.CATEGORY_ALARM)
                .addAction(button("Snooze 5 min", "snooze", title))
                .addAction(button("Dismiss", "stop", title))
                .build());
        // Opens at once when the app is on screen; otherwise the full-screen notification does it
        try { startActivity(screen); } catch (Exception ignored) { }
        release();
        File song = new File(getFilesDir(), "song");
        if (!play(Uri.fromFile(song))) play(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM));
        return START_NOT_STICKY;
    }

    private NotificationChannel channel() {
        NotificationChannel c = new NotificationChannel("alarm2", "Alarms", NotificationManager.IMPORTANCE_HIGH);
        c.setSound(null, null); // the service plays the song itself
        return c;
    }

    private boolean play(Uri uri) {
        try {
            player = new MediaPlayer();
            player.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
            player.setDataSource(this, uri);
            player.setLooping(true);
            player.prepare();
            player.start();
            return true;
        } catch (Exception e) {
            release();
            return false;
        }
    }

    private Notification.Action button(String label, String action, String title) {
        PendingIntent p = PendingIntent.getService(this, action.hashCode(),
                new Intent(this, Ring.class).setAction(action).putExtra("title", title),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Action.Builder(null, label, p).build();
    }

    private void release() { if (player != null) player.release(); player = null; }
    @Override public void onDestroy() {
        release();
        title = null;
        if (AlarmScreen.open != null) AlarmScreen.open.finish();
    }
    @Override public IBinder onBind(Intent i) { return null; }
}
