package je.site.timeflow;

import android.app.Activity;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.*;

public class AlarmScreen extends Activity {
    static AlarmScreen open;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Ring.title == null) { finish(); return; }
        open = this;
        if (Build.VERSION.SDK_INT >= 27) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
        }
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(60, 60, 60, 60);
        TextView text = new TextView(this);
        text.setText(Ring.title);
        text.setTextSize(28);
        text.setGravity(Gravity.CENTER);
        box.addView(text);
        box.addView(button("Snooze 5 min", "snooze"));
        box.addView(button("Stop", "stop"));
        setContentView(box);
    }

    private Button button(String label, String action) {
        Button v = new Button(this);
        v.setText(label);
        v.setTextSize(22);
        v.setOnClickListener(x -> {
            startService(new Intent(this, Ring.class).setAction(action).putExtra("title", Ring.title));
            finish();
        });
        return v;
    }

    @Override protected void onDestroy() {
        if (open == this) open = null;
        super.onDestroy();
    }
}
