public class Checkpoint2D : MonoBehaviour {
public int checkpointIndex=1;
void OnTriggerEnter2D(Collider2D other){if(other.gameObject.CompareTag("Player"))Events.Emit("race.checkpoint",checkpointIndex);}
}
