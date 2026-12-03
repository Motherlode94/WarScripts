public class RaceClock : MonoBehaviour {
public float elapsed=0;
public bool running=false;
void Start(){Events.On("race.start","Begin");Events.On("race.finish","Finish");}
void Begin(){elapsed=0;running=true;}
void Finish(){running=false;}
void Update(){if(running)elapsed+=Time.deltaTime;}
}
