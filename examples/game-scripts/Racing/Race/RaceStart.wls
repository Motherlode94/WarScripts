public class RaceStart : MonoBehaviour {
public float countdown=3;
private float remaining;
private bool started=false;
void Start(){remaining=countdown;}
void Update(){if(started)return;remaining-=Time.deltaTime;if(remaining<=0){started=true;Events.Emit("race.start");}}
}
