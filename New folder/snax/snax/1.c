#include<stdio.h>
void swap(int * , int *);
void main(){
    printf("^77");
    int a = printf("hello");
    printf("%d", a);

    printf("enter a no.");
    scanf("%d", &a);
    printf("a:%d\n",a);
    int x = 3;
    int y = 5;
    printf("Original: %d,%d\n",x,y);
    swap(&x,&y);
    printf("After: %d,%d",x,y);
}

void swap(int *a, int *b){
    int temp = *a;
    *a = *b;
    *b = temp; 
}