package je.site.timeflow;

import android.app.*;
import android.content.*;
import org.json.*;

public class Alarms extends BroadcastReceiver {
    static void replace(Context c, String json) {
        SharedPreferences p = c.getSharedPreferences("alarms", 0);
        try {
            int old = new JSONArray(p.getString("list", "[]")).length();
            for (int i = 0; i < old; i++) c.getSystemService(AlarmManager.class).cancel(intent(c, i, ""));
            JSONArray list = new JSONArray(json);
            p.edit().putString("list", json).apply();
            for (int i = 0; i < list.length(); i++) {
                JSONObject a = list.getJSONObject(i);
                if (a.getLong("at") > System.currentTimeMillis()) set(c, i, a.getLong("at"), a.getString("title"));
            }
        } catch (Exception ignored) { }
    }

    static PendingIntent intent(Context c, int id, String title) {
        return PendingIntent.getBroadcast(c, id, new Intent(c, Alarms.class).setAction("ring").putExtra("title", title),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void set(Context c, int id, long at, String title) {
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, Main.class), PendingIntent.FLAG_IMMUTABLE);
        try {
            c.getSystemService(AlarmManager.class).setAlarmClock(new AlarmManager.AlarmClockInfo(at, open), intent(c, id, title));
        } catch (SecurityException ignored) { }
    }

    @Override public void onReceive(Context c, Intent i) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()))
            replace(c, c.getSharedPreferences("alarms", 0).getString("list", "[]"));
        else if ("ring".equals(i.getAction()))
            c.startForegroundService(new Intent(c, Ring.class).putExtra("title", i.getStringExtra("title")));
    }
}
