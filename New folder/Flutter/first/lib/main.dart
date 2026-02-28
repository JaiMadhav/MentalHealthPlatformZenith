import 'package:flutter/material.dart';

void main(){
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    void dTap(){
      print("CBSE CLASS VIDEOS");
    }
    return MaterialApp(

      debugShowCheckedModeBanner: false,
      home: Scaffold(
        backgroundColor: Colors.grey,
        body: ListView(
          scrollDirection: Axis.horizontal,
          //main/CROSSAxisAlignment:
          children: [
            Container(
              color: Colors.red,
              width: 345,
              alignment: Alignment.center,
              child: Icon(Icons.incomplete_circle_sharp, size: 140 ),
            ),
            Container(
              color: Colors.blue,
              width: 340,
              alignment: Alignment.center,
              child: Icon(Icons.incomplete_circle_sharp, size: 140 ),
            ),
            GestureDetector(
              onDoubleTap: dTap,
              child: Container(
                color: Colors.green,
                width: 450,
                alignment: Alignment.center,
                child: Icon(Icons.incomplete_circle_sharp, size: 140 ),
              ),
            )

          ],
        )
      ),
















      /*
        debugShowCheckedModeBanner: false,
        home: Scaffold(
            backgroundColor: Colors.blue[100],
            appBar: AppBar(
              title: Text('CBSE'),
              leading: Icon(Icons.menu)

            ),
            body: Center(
              child: Container(
                child: Icon(Icons.access_alarm, color: Colors.purple)
              ),













              /*
                child: Container(
                    height: 100,
                    width: 100,
                    decoration: BoxDecoration(
                      color: Colors.purple,
                      borderRadius: BorderRadius.circular(20)
                    ),
                    padding: EdgeInsets.all(25),
                    child: Text('Jai',
                    style: TextStyle(color: Colors.black,
                    fontSize: 22))
                )
              */
            )
        )
        */
    );
  }
}