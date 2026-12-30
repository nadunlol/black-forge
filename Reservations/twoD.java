/*import java.util.Scanner;
public class Arrays{

    /*public static void main(String[] args){
        String names[] = new String[5];
        int age[] = {22,23,24,25};

        System.out.println(age[1]);

        for(int i : age){
            System.out.println(i);
        }
    }*/

/* 
    public static void main(String[] args){
        String Films[] = new String[5];
        Films[0] = "Reze hen";
        Films[1] = "Redline";
        Films[2] = "Noroi";

        for(int i=0; i<=4; i++){
            System.out.println(Films[i]);
        }
    }
}
*/

/*Create a system to take goods list from your mother. 
first you need to take the number of elements which you're going to purchase*/



 /*    public static void main(String[] args){

        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of items needed: ");
        int itemNo = scanner.nextInt();

        String Items[] = new String[itemNo];

        for(int i=0; i<=itemNo; i++){
            System.out.println("Enter the names of items needed: ");
            Items[i] = scanner.next();
        }

        for(String item : Items){
            System.out.println(item);
        }
    }
        */
/* 
       public static void main (String [] args){
        String students[] = 
       } 
}
*/
/* 
import java.util.Scanner;

public class Arrays {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // Step 2: Define arrays
        System.out.print("Enter number of students: ");
        int numStudents = input.nextInt();
        input.nextLine(); // consume newline

        String[] students = new String[numStudents];
        double[] scores = new double[numStudents];

        // Step 3: Get names and scores
        for (int i = 0; i < numStudents; i++) {
            System.out.print("Enter name of student " + (i + 1) + ": ");
            students[i] = input.nextLine();

            System.out.print("Enter test score for " + students[i] + ": ");
            scores[i] = input.nextDouble();
            input.nextLine(); // consume newline
        }

        // Step 4: Compute average
        double total = 0;
        for (double score : scores) {
            total += score;
        }
        double average = total / numStudents;
        System.out.println("\nOverall average score: " + average);

        // Step 5: Display each student's info
        System.out.println("\nStudent Details:");
        for (int i = 0; i < numStudents; i++) {
            double difference = scores[i] - average;
            System.out.printf("%s: Score = %.2f, Difference from average = %.2f%n",
                    students[i], scores[i], difference);
        }

        input.close();
    }
}
*/
/* 
public class ArrayPass{
    public static void main(String [] args){
        int [] age = {1,2,3,4,5};
        Cooking(age);
    }

    public static void Cooking (int x[]){
        for(int i : x){
            System.out.println(i);
        }
    }
}
*/
/*public class ArrayPass{
    public static void main(String [] args){
        int [] myarray = Cooking();
    for (int i : myarray){
        System.out.println(i);
    }
    }

    public static int[] Cooking(){
        int [] age = {1,2,3,4,5};
        return array;
        
    }
}
    */

/*mport java.util.Arrays;

public class ArrayPass{
    public static void main(String [] args){
        int [] myarray = Cooking();

    for (int i : myarray){
        System.out.println(i);
    }
    }

    public static int[] Cooking(){
        int [] array = {5,2,8,1,4};
        Arrays.sort(array);
        System.out.println("Smallest amount is " +array[0]);
        return array;   
    }
}
    

    public class People{

        public static void main(String [] args){
            Person [] array = new Person[3];

            array[0] = new Person("Amal", "Male", 11);
        }
    }

public class twoD{
    public static void main(String [] args){
        int [][] numbers = new int[2][3];

        numbers[0][0] = 1;
        numbers[0][1] = 2;
        numbers[0][2] = 3;
        numbers[1][0] = 4;
        numbers[1][1] = 5;
        numbers[1][2] = 6;

        System.out.println(numbers[1][2]);

        for(int i = 0; i<=1; i++){
            for(int j=0; j<=2; j++){
                System.out.print(numbers[i][j] + " " );
            }
        }
    
    }
}

public class twoD{
    public static void main(String [] args){
        int [][] numbers = new int[3][2];

        for(int i=0; i<=2; i++){
            int x = 2;
            for(int j=0; j<=1; j++){
             numbers [i][j] = x;    
             x += 2;   
            }
        }
        for(int k = 0; k<=2; k++){
            for(int j=0; j<=1; j++){
                System.out.print(numbers[k][j]);
            }
        }
    }
}
public class twoD{
    public static void main(String [] args){
        int [][] sample = {{1,2,3},{4,5,6}};

        for(int r=0; r<sample.length; r++){
            for(int c=0; c<sample[r].length; c++){
                System.out.println(sample[r][c]);
            }
        }
    }
}

public class temp{
    public static void main(String [] args){
        int [][] temp = new int[1][5];

        temp[1][0] = 1;
        temp[1][1] = 2;
        temp[1][2] = 3;
        temp[1][3] = 4;
        temp[1][4] = 5;
        temp[0][0] = 6;
        temp[0][1] = 3;
        temp[0][2] = 4;
        temp[0][3] = 5;
        temp[0][4] = 6;

        for(int r=0; r<sample.length; r++){
            for(int c=0; c<sample[r].length; c++){
                System.out.println(sample[r][c]);
            }
        }
    }
}*/
