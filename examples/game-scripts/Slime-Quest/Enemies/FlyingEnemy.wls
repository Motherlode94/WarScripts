public class FlyingEnemy : MonoBehaviour {
public float speed=1;
public float distance=3;
public float amplitude=1;
private Vector3 origin;
void Start(){origin=transform.position;} void Update(){transform.position=origin+new Vector3(Mathf.PingPong(Time.time*speed,distance),Mathf.Sin(Time.time*speed)*amplitude,0);}
}
