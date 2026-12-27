/* ぺんぎん・有明号：共同運行のシミュレーション用時刻。 */
window.AriakeJointService = {
  "name": "ぺんぎん・有明号",
  "duration": 65,
  "startsOn": "2027-01-01",
  "routes": {
    "out": {
      "stops": [
        "Pタウン21",
        "諫早インター",
        "大村インター",
        "有明大橋",
        "干潟橋",
        "有明湊バスターミナル"
      ],
      "trips": [
        {
          "times": [
            "07:00",
            "07:17",
            "07:31",
            "07:49",
            "07:58",
            "08:05"
          ],
          "operator": "ペン鉄バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "09:00",
            "09:17",
            "09:31",
            "09:49",
            "09:58",
            "10:05"
          ],
          "operator": "有明湊バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "11:00",
            "11:17",
            "11:31",
            "11:49",
            "11:58",
            "12:05"
          ],
          "operator": "ペン鉄バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "13:00",
            "13:17",
            "13:31",
            "13:49",
            "13:58",
            "14:05"
          ],
          "operator": "有明湊バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "15:00",
            "15:17",
            "15:31",
            "15:49",
            "15:58",
            "16:05"
          ],
          "operator": "ペン鉄バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "21:45",
            "22:02",
            "22:16",
            "22:34",
            "22:43",
            "22:50"
          ],
          "operator": "有明湊バス",
          "last": true,
          "finalAriake": true
        }
      ]
    },
    "in": {
      "stops": [
        "有明湊バスターミナル",
        "干潟橋",
        "有明大橋",
        "大村インター",
        "諫早インター",
        "Pタウン21"
      ],
      "trips": [
        {
          "times": [
            "07:30",
            "07:37",
            "07:46",
            "08:04",
            "08:18",
            "08:35"
          ],
          "operator": "有明湊バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "09:30",
            "09:37",
            "09:46",
            "10:04",
            "10:18",
            "10:35"
          ],
          "operator": "ペン鉄バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "11:30",
            "11:37",
            "11:46",
            "12:04",
            "12:18",
            "12:35"
          ],
          "operator": "有明湊バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "13:30",
            "13:37",
            "13:46",
            "14:04",
            "14:18",
            "14:35"
          ],
          "operator": "ペン鉄バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "15:30",
            "15:37",
            "15:46",
            "16:04",
            "16:18",
            "16:35"
          ],
          "operator": "有明湊バス",
          "last": false,
          "finalAriake": false
        },
        {
          "times": [
            "17:30",
            "17:37",
            "17:46",
            "18:04",
            "18:18",
            "18:35"
          ],
          "operator": "ペン鉄バス",
          "last": true,
          "finalAriake": false
        }
      ]
    }
  }
};
